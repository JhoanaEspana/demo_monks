'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Share2, ShoppingCart, ChevronLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import type { ProductDetail } from '@/lib/schemas/product.schema'
import { useIsMounted } from '@/hooks/useIsMounted'
import { ImageGallery } from '@/components/shared/ImageGallery'
import { StarRating } from '@/components/shared/StarRating'
import { QuantitySelector } from '@/components/shared/QuantitySelector'
import { IconButton } from '@/components/shared/IconButton'
import { t } from '@/lib/i18n'

interface ProductDetailProps {
    product: ProductDetail
}

export function ProductDetail({ product }: ProductDetailProps) {
    const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M')
    const [selectedColor, setSelectedColor] = useState(
        product.colors[0] || 'Black'
    )
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState<
        'description' | 'specifications' | 'shipping'
    >('description')

    const addItem = useCartStore((state) => state.addItem)
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
    const isFavorite = useFavoritesStore((state) =>
        state.isFavorite(product.id)
    )
    const isMounted = useIsMounted()

    const handleAddToCart = () => {
        addItem(
            {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
                rating: product.rating,
                inStock: product.inStock,
                stock: product.stock,
            },
            quantity,
            selectedSize,
            selectedColor
        )
    }

    const colorMap: Record<string, string> = {
        White: '#ffffff',
        Gray: '#9ca3af',
        Navy: '#1e3a8a',
        Black: '#000000',
        Silver: '#c0c0c0',
        Gold: '#ffd700',
        'Rose Gold': '#e8b4b8',
        Beige: '#f5f5dc',
        Blanco: '#ffffff',
        Gris: '#9ca3af',
        Azul: '#1e3a8a',
        Negro: '#000000',
        Plata: '#c0c0c0',
        Oro: '#ffd700',
        'Oro Rosa': '#e8b4b8',
        Beige: '#f5f5dc',
    }

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className='py-16'
            aria-labelledby='product-title'>
            <div className='container mx-auto px-4'>
                <Link
                    href='/products'
                    className='inline-flex items-center gap-2 mb-8 text-gray-600 hover:text-black transition-colors focus-visible-ring rounded'>
                    <ChevronLeft className='w-5 h-5' aria-hidden='true' />
                    <span>{t('product.backToProducts')}</span>
                </Link>

                <div className='grid md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
                    {/* Image Gallery */}
                    <ImageGallery images={product.images} alt={product.title} />

                    {/* Product Info */}
                    <div className='flex flex-col'>
                        <div className='mb-4'>
                            <span className='inline-block bg-gray-100 px-3 py-1 rounded-full text-sm mb-2'>
                                {product.category}
                            </span>
                            <h1 id='product-title' className='text-3xl mb-2'>
                                {product.title}
                            </h1>
                            <div className='mb-4'>
                                <StarRating
                                    rating={product.rating}
                                    showLabel={true}
                                />
                                <span className='text-gray-600 ml-2'>
                                    ({product.reviews} {t('product.reviews')})
                                </span>
                            </div>
                            <p className='text-3xl mb-6 font-semibold'>
                                ${product.price}
                            </p>
                        </div>

                        {/* Color Selection */}
                        {product.colors.length > 0 && (
                            <div className='mb-6'>
                                <label className='block mb-3'>
                                    {t('product.color')}:{' '}
                                    <span className='font-medium'>
                                        {selectedColor}
                                    </span>
                                </label>
                                <div
                                    className='flex gap-3'
                                    role='radiogroup'
                                    aria-label={t('product.colorSelection')}>
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() =>
                                                setSelectedColor(color)
                                            }
                                            className={`w-12 h-12 rounded-full border-2 transition-all focus-visible-ring ${
                                                selectedColor === color
                                                    ? 'border-black scale-110'
                                                    : 'border-gray-300'
                                            }`}
                                            style={{
                                                backgroundColor:
                                                    colorMap[color] || color,
                                            }}
                                            aria-label={`${t('product.selectColor')} ${color}`}
                                            aria-pressed={
                                                selectedColor === color
                                            }
                                            role='radio'>
                                            <span className='sr-only'>
                                                {color}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Selection */}
                        {product.sizes.length > 0 && (
                            <div className='mb-6'>
                                <label className='block mb-3'>
                                    {t('product.size')}:{' '}
                                    <span className='font-medium'>
                                        {selectedSize}
                                    </span>
                                </label>
                                <div
                                    className='flex gap-3 flex-wrap'
                                    role='radiogroup'
                                    aria-label={t('product.sizeSelection')}>
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() =>
                                                setSelectedSize(size)
                                            }
                                            className={`px-4 py-2 border rounded-lg transition-colors focus-visible-ring ${
                                                selectedSize === size
                                                    ? 'border-black bg-black text-white'
                                                    : 'border-gray-300 hover:border-gray-400'
                                            }`}
                                            aria-label={`${t('product.selectSize')} ${size}`}
                                            aria-pressed={selectedSize === size}
                                            role='radio'>
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div className='mb-6'>
                            <label className='block mb-3'>{t('product.quantity')}</label>
                            <div className='flex items-center gap-4'>
                                <QuantitySelector
                                    value={quantity}
                                    min={1}
                                    max={product.stock}
                                    onChange={setQuantity}
                                />
                                <span className='text-gray-600'>
                                    {t('product.available')}: {product.stock} {t('product.items')}
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className='flex gap-4 mb-8'>
                            <button
                                onClick={handleAddToCart}
                                className='flex-1 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 focus-visible-ring'
                                aria-label={`${t('common.addToCart')} ${quantity} ${product.title}`}>
                                <ShoppingCart
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                                {t('common.addToCart')}
                            </button>
                            <IconButton
                                icon={Heart}
                                variant='outline'
                                size='lg'
                                onClick={() =>
                                    toggleFavorite({
                                        id: product.id,
                                        title: product.title,
                                        price: product.price,
                                        image: product.image,
                                        category: product.category,
                                        rating: product.rating,
                                        inStock: product.inStock,
                                        stock: product.stock,
                                    })
                                }
                                ariaLabel={
                                    isMounted && isFavorite
                                        ? `Eliminar ${product.title} de favoritos`
                                        : `Añadir ${product.title} a favoritos`
                                }
                                isPressed={isMounted ? isFavorite : false}
                                className={`border-black ${
                                    isMounted && isFavorite
                                        ? '[&_svg]:fill-red-500 [&_svg]:text-red-500'
                                        : ''
                                }`}
                            />
                            <IconButton
                                icon={Share2}
                                variant='outline'
                                size='lg'
                                ariaLabel={t('product.share')}
                                className='border-black'
                            />
                        </div>

                        {/* Tabs */}
                        <div>
                            <div
                                className='flex gap-4 border-b mb-4'
                                role='tablist'
                                aria-label={t('product.productInfoTabs')}>
                                <button
                                    onClick={() => setActiveTab('description')}
                                    className={`pb-2 px-1 transition-colors focus-visible-ring ${
                                        activeTab === 'description'
                                            ? 'border-b-2 border-black'
                                            : 'text-gray-500'
                                    }`}
                                    role='tab'
                                    aria-selected={activeTab === 'description'}
                                    aria-controls='description-panel'
                                    id='description-tab'>
                                    {t('product.description')}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveTab('specifications')
                                    }
                                    className={`pb-2 px-1 transition-colors focus-visible-ring ${
                                        activeTab === 'specifications'
                                            ? 'border-b-2 border-black'
                                            : 'text-gray-500'
                                    }`}
                                    role='tab'
                                    aria-selected={
                                        activeTab === 'specifications'
                                    }
                                    aria-controls='specifications-panel'
                                    id='specifications-tab'>
                                    {t('product.specifications')}
                                </button>
                                <button
                                    onClick={() => setActiveTab('shipping')}
                                    className={`pb-2 px-1 transition-colors focus-visible-ring ${
                                        activeTab === 'shipping'
                                            ? 'border-b-2 border-black'
                                            : 'text-gray-500'
                                    }`}
                                    role='tab'
                                    aria-selected={activeTab === 'shipping'}
                                    aria-controls='shipping-panel'
                                    id='shipping-tab'>
                                    {t('product.shipping')}
                                </button>
                            </div>
                            <div className='text-gray-600'>
                                <AnimatePresence mode='wait'>
                                    {activeTab === 'description' && (
                                        <motion.div
                                            key='description'
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            role='tabpanel'
                                            id='description-panel'
                                            aria-labelledby='description-tab'>
                                            <p className='mb-4'>
                                                {product.description}
                                            </p>
                                        </motion.div>
                                    )}
                                    {activeTab === 'specifications' && (
                                        <motion.div
                                            key='specifications'
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            role='tabpanel'
                                            id='specifications-panel'
                                            aria-labelledby='specifications-tab'>
                                            <ul className='space-y-2'>
                                                {Object.entries(
                                                    product.specifications
                                                ).map(([key, value]) => (
                                                    <li
                                                        key={key}
                                                        className='flex justify-between'>
                                                        <span className='capitalize'>
                                                            {key}:
                                                        </span>
                                                        <span className='text-black font-medium'>
                                                            {value}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    )}
                                    {activeTab === 'shipping' && (
                                        <motion.div
                                            key='shipping'
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            role='tabpanel'
                                            id='shipping-panel'
                                            aria-labelledby='shipping-tab'>
                                            <p className='mb-4'>
                                                {t('product.freeShipping')} $
                                                {
                                                    product.shipping
                                                        .freeShippingThreshold
                                                }. {t('product.standardDelivery')}{' '}
                                                {
                                                    product.shipping
                                                        .standardDelivery
                                                }.
                                            </p>
                                            <p className='mb-4'>
                                                {t('product.expressShipping')}{' '}
                                                {
                                                    product.shipping
                                                        .expressDelivery
                                                }.
                                            </p>
                                            <p>
                                                {product.shipping.returnPolicy}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    )
}
