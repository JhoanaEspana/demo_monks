'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore, type CartItem } from '@/store/useCartStore'
import { QuantitySelector } from '@/components/shared/QuantitySelector'
import { useIsMounted } from '@/hooks/useIsMounted'
import { getProductSlugById } from '@/lib/data/products'

export function Cart() {
    const items = useCartStore((state) => state.items)
    const removeItem = useCartStore((state) => state.removeItem)
    const updateQuantity = useCartStore((state) => state.updateQuantity)
    const getTotalPrice = useCartStore((state) => state.getTotalPrice)
    const clearCart = useCartStore((state) => state.clearCart)
    const isMounted = useIsMounted()

    const total = getTotalPrice()
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

    const handleRemoveItem = (item: CartItem) => {
        removeItem(item.id, item.selectedSize, item.selectedColor)
    }

    const handleQuantityChange = (item: CartItem, quantity: number) => {
        updateQuantity(item.id, quantity, item.selectedSize, item.selectedColor)
    }

    if (!isMounted) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-32 bg-gray-200 rounded"></div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center min-h-[60vh] text-center"
                >
                    <div className="mb-6 p-6 bg-gray-100 rounded-full">
                        <ShoppingBag className="w-16 h-16 text-gray-400" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Tu carrito está vacío</h2>
                    <p className="text-gray-600 mb-8 max-w-md">
                        Agrega productos a tu carrito para comenzar a comprar
                    </p>
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors focus-visible-ring"
                    >
                        Explorar productos
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto"
            >
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold">Carrito de compras</h1>
                    <span className="text-gray-600">
                        {itemCount} {itemCount === 1 ? 'producto' : 'productos'}
                    </span>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Lista de productos */}
                    <div className="md:col-span-2 space-y-4">
                        <AnimatePresence mode="popLayout">
                            {items.map((item) => (
                                <motion.div
                                    key={`${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                    layout
                                    className="bg-white border rounded-lg p-4 md:p-6 flex gap-4 md:gap-6"
                                >
                                    <Link
                                        href={`/product/${getProductSlugById(item.id) || item.id}`}
                                        className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden group"
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            sizes="(max-width: 768px) 96px, 128px"
                                        />
                                    </Link>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex-1 min-w-0">
                                                <Link
                                                    href={`/product/${getProductSlugById(item.id) || item.id}`}
                                                    className="text-lg font-semibold hover:text-gray-600 transition-colors line-clamp-2"
                                                >
                                                    {item.title}
                                                </Link>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {item.category}
                                                </p>
                                                {(item.selectedSize || item.selectedColor) && (
                                                    <div className="flex gap-2 mt-2">
                                                        {item.selectedSize && (
                                                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                                                Talla: {item.selectedSize}
                                                            </span>
                                                        )}
                                                        {item.selectedColor && (
                                                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                                                Color: {item.selectedColor}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            <button
                                                onClick={() => handleRemoveItem(item)}
                                                className="p-2 hover:bg-red-50 rounded-lg transition-colors focus-visible-ring text-red-600 flex-shrink-0"
                                                aria-label={`Eliminar ${item.title} del carrito`}
                                            >
                                                <Trash2 className="w-5 h-5" aria-hidden="true" />
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center gap-4">
                                                <QuantitySelector
                                                    value={item.quantity}
                                                    min={1}
                                                    max={99}
                                                    onChange={(quantity) =>
                                                        handleQuantityChange(item, quantity)
                                                    }
                                                    className="border-gray-300"
                                                />
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-bold">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </p>
                                                {item.quantity > 1 && (
                                                    <p className="text-sm text-gray-500">
                                                        ${item.price.toFixed(2)} c/u
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <div className="pt-4">
                            <button
                                onClick={clearCart}
                                className="text-sm text-red-600 hover:text-red-700 transition-colors focus-visible-ring"
                            >
                                Vaciar carrito
                            </button>
                        </div>
                    </div>

                    {/* Resumen del pedido */}
                    <div className="md:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white border rounded-lg p-6 sticky top-24"
                        >
                            <h2 className="text-xl font-bold mb-6">Resumen del pedido</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Envío</span>
                                    <span className="text-green-600">Gratis</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors focus-visible-ring mb-4 flex items-center justify-center gap-2"
                                aria-label="Proceder al checkout"
                            >
                                Proceder al pago
                                <ArrowRight className="w-5 h-5" aria-hidden="true" />
                            </button>

                            <Link
                                href="/products"
                                className="block text-center text-gray-600 hover:text-black transition-colors focus-visible-ring"
                            >
                                Continuar comprando
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

