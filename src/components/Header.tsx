'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { motion } from 'framer-motion'
import { useIsMounted } from '@/hooks/useIsMounted'

export function Header() {
    const totalItems = useCartStore((state) => state.getTotalItems())
    const isMounted = useIsMounted()

    return (
        <header className='border-b sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
            <div className='container mx-auto px-4 py-4'>
                <nav
                    className='flex items-center justify-between'
                    role='navigation'
                    aria-label='Navegación principal'>
                    <div className='flex items-center gap-8'>
                        <Link
                            href='/'
                            className='text-2xl font-bold focus-visible-ring rounded'
                            aria-label='StyleHub Inicio'>
                            StyleHub
                        </Link>
                        <ul className='hidden md:flex gap-6' role='menubar'>
                            <li role='none'>
                                <Link
                                    href='/products'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    Tienda
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/products'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    Novedades
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/products'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    Colecciones
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/about'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    Acerca de
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className='flex items-center gap-4'>
                        <button
                            className='p-2 hover:bg-gray-100 rounded-full transition-colors focus-visible-ring'
                            aria-label='Buscar'>
                            <Search className='w-5 h-5' aria-hidden='true' />
                        </button>
                        <Link
                            href='/cart'
                            className='p-2 hover:bg-gray-100 rounded-full transition-colors relative focus-visible-ring'
                            aria-label={
                                isMounted
                                    ? `Carrito de compras con ${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'}`
                                    : 'Carrito de compras'
                            }>
                            <ShoppingCart
                                className='w-5 h-5'
                                aria-hidden='true'
                            />
                            {isMounted && totalItems > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className='absolute top-0 right-0 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'
                                    aria-label={`${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'} en el carrito`}>
                                    {totalItems}
                                </motion.span>
                            )}
                        </Link>
                        <button
                            className='p-2 md:hidden hover:bg-gray-100 rounded-full transition-colors focus-visible-ring'
                            aria-label='Menú'
                            aria-expanded='false'>
                            <Menu className='w-5 h-5' aria-hidden='true' />
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    )
}
