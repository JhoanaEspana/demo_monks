'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
    Heart,
    Share2,
    Minus,
    Plus,
    ShoppingCart,
    ChevronLeft,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/useCartStore'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import type { ProductDetail } from '@/lib/schemas/product.schema'
import { useIsMounted } from '@/hooks/useIsMounted'
import { Rating } from '@/components/shared/Rating'

interface ProductDetailProps {
    product: ProductDetail
}

export function ProductDetail({ product }: ProductDetailProps) {
    const [selectedImage, setSelectedImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M')
    const [selectedColor, setSelectedColor] = useState(
        product.colors[0] || 'Negro'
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

    const handleQuantityChange = (type: 'increase' | 'decrease') => {
        if (type === 'increase') {
            setQuantity(quantity + 1)
        } else if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }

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

    const getColorValue = (colorName: string): string => {
        const colorMap: Record<string, string> = {
            // Colores en español
            Blanco: '#ffffff',
            Gris: '#9ca3af',
            'Azul Marino': '#1e3a8a',
            Negro: '#000000',
            Plateado: '#c0c0c0',
            Dorado: '#ffd700',
            'Rosa Dorado': '#e8b4b8',
            Beige: '#f5f5dc',
            // Colores en inglés (para compatibilidad)
            White: '#ffffff',
            Gray: '#9ca3af',
            Navy: '#1e3a8a',
            Black: '#000000',
            Silver: '#c0c0c0',
            Gold: '#ffd700',
            'Rose Gold': '#e8b4b8',
        }

        // Buscar en el mapa (case-insensitive)
        const normalizedColor = colorName.trim()
        return (
            colorMap[normalizedColor] ||
            colorMap[normalizedColor.toLowerCase()] ||
            '#cccccc'
        )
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
                    <span>Volver a Productos</span>
                </Link>

                <div className='grid md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
                    {/* Image Gallery */}
                    <div>
                        <div className='mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-square relative'>
                            <Image
                                src={product.images[selectedImage]}
                                alt={`${product.title} - Vista ${
                                    selectedImage + 1
                                }`}
                                fill
                                className='object-cover'
                                sizes='(max-width: 768px) 100vw, 50vw'
                                priority={selectedImage === 0}
                            />
                        </div>
                        <div
                            className='grid grid-cols-4 gap-4'
                            role='list'
                            aria-label='Product image gallery'>
                            {product.images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`bg-gray-100 rounded-lg overflow-hidden aspect-square border-2 transition-colors relative focus-visible-ring ${
                                        selectedImage === index
                                            ? 'border-black'
                                            : 'border-transparent'
                                    }`}
                                    aria-label={`Ver imagen del producto ${
                                        index + 1
                                    }`}
                                    aria-pressed={selectedImage === index}
                                    role='listitem'>
                                    <Image
                                        src={img}
                                        alt={`${product.title} miniatura ${
                                            index + 1
                                        }`}
                                        fill
                                        className='object-cover'
                                        sizes='(max-width: 768px) 25vw, 12.5vw'
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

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
                                <Rating
                                    rating={product.rating}
                                    reviews={product.reviews}
                                />
                            </div>
                            <p className='text-3xl mb-6 font-semibold'>
                                ${product.price}
                            </p>
                        </div>

                        {product.colors.length > 0 && (
                            <div className='mb-6'>
                                <label className='block mb-3'>
                                    Color:{' '}
                                    <span className='font-medium'>
                                        {selectedColor}
                                    </span>
                                </label>
                                <div
                                    className='flex gap-3'
                                    role='radiogroup'
                                    aria-label='Selección de color'>
                                    {product.colors.map((color) => {
                                        const colorValue = getColorValue(color)
                                        const isLightColor = [
                                            '#ffffff',
                                            '#f5f5dc',
                                            '#c0c0c0',
                                            '#e8b4b8',
                                        ].includes(colorValue)
                                        const isSelected =
                                            selectedColor === color

                                        return (
                                            <button
                                                key={color}
                                                onClick={() =>
                                                    setSelectedColor(color)
                                                }
                                                className={`w-12 h-12 rounded-full border-2 transition-all focus-visible-ring ${
                                                    isSelected
                                                        ? 'border-black scale-110 shadow-lg'
                                                        : isLightColor
                                                        ? 'border-gray-400'
                                                        : 'border-gray-300'
                                                }`}
                                                style={{
                                                    backgroundColor: colorValue,
                                                }}
                                                aria-label={`Seleccionar color ${color}`}
                                                aria-pressed={isSelected}
                                                role='radio'>
                                                <span className='sr-only'>
                                                    {color}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Size Selection */}
                        {product.sizes.length > 0 && (
                            <div className='mb-6'>
                                <label className='block mb-3'>
                                    Talla:{' '}
                                    <span className='font-medium'>
                                        {selectedSize}
                                    </span>
                                </label>
                                <div
                                    className='flex gap-3 flex-wrap'
                                    role='radiogroup'
                                    aria-label='Selección de talla'>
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
                                            aria-label={`Seleccionar talla ${size}`}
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
                            <label className='block mb-3'>Cantidad</label>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center border rounded-lg'>
                                    <button
                                        onClick={() =>
                                            handleQuantityChange('decrease')
                                        }
                                        className='p-3 hover:bg-gray-100 transition-colors focus-visible-ring'
                                        aria-label='Disminuir cantidad'
                                        disabled={quantity <= 1}>
                                        <Minus
                                            className='w-4 h-4'
                                            aria-hidden='true'
                                        />
                                    </button>
                                    <span
                                        className='px-6'
                                        aria-live='polite'
                                        aria-atomic='true'>
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() =>
                                            handleQuantityChange('increase')
                                        }
                                        className='p-3 hover:bg-gray-100 transition-colors focus-visible-ring'
                                        aria-label='Aumentar cantidad'>
                                        <Plus
                                            className='w-4 h-4'
                                            aria-hidden='true'
                                        />
                                    </button>
                                </div>
                                <span className='text-gray-600'>
                                    Disponible: {product.stock}{' '}
                                    {product.stock === 1
                                        ? 'unidad'
                                        : 'unidades'}
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className='flex gap-4 mb-8'>
                            <button
                                onClick={handleAddToCart}
                                className='flex-1 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 focus-visible-ring'
                                aria-label={`Añadir ${quantity} ${product.title} al carrito`}>
                                <ShoppingCart
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                                Añadir al Carrito
                            </button>
                            <button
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
                                className='border border-black p-4 rounded-lg hover:bg-gray-100 transition-colors focus-visible-ring'
                                aria-label={
                                    isMounted && isFavorite
                                        ? `Eliminar ${product.title} de favoritos`
                                        : `Añadir ${product.title} a favoritos`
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
                                className='border border-black p-4 rounded-lg hover:bg-gray-100 transition-colors focus-visible-ring'
                                aria-label='Compartir producto'>
                                <Share2
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                            </button>
                        </div>

                        {/* Tabs */}
                        <div>
                            <div
                                className='flex gap-4 border-b mb-4'
                                role='tablist'
                                aria-label='Pestañas de información del producto'>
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
                                    Descripción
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
                                    Especificaciones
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
                                    Envío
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
                                                ).map(([key, value]) => {
                                                    const labelMap: Record<
                                                        string,
                                                        string
                                                    > = {
                                                        material: 'Material',
                                                        weight: 'Peso',
                                                        dimensions:
                                                            'Dimensiones',
                                                        care: 'Cuidado',
                                                        origin: 'Origen',
                                                        battery: 'Batería',
                                                        connectivity:
                                                            'Conectividad',
                                                        movement: 'Movimiento',
                                                    }
                                                    return (
                                                        <li
                                                            key={key}
                                                            className='flex justify-between'>
                                                            <span>
                                                                {labelMap[
                                                                    key.toLowerCase()
                                                                ] || key}
                                                                :
                                                            </span>
                                                            <span className='text-black font-medium'>
                                                                {value}
                                                            </span>
                                                        </li>
                                                    )
                                                })}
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
                                                Envío gratis en pedidos
                                                superiores a $
                                                {
                                                    product.shipping
                                                        .freeShippingThreshold
                                                }
                                                . La entrega estándar tarda{' '}
                                                {
                                                    product.shipping
                                                        .standardDelivery
                                                }
                                                .
                                            </p>
                                            <p className='mb-4'>
                                                Envío exprés disponible por un
                                                cargo adicional. Entrega en{' '}
                                                {
                                                    product.shipping
                                                        .expressDelivery
                                                }
                                                .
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
