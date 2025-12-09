'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { motion } from 'framer-motion'
import { useIsMounted } from '@/hooks/useIsMounted'
import { IconButton } from '@/components/shared/IconButton'
import { Container } from '@/components/shared/Container'
import { t } from '@/lib/i18n'

export function Header() {
    const totalItems = useCartStore((state) => state.getTotalItems())
    const isMounted = useIsMounted()

    return (
        <header className='border-b sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
            <Container className='py-4'>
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
                                    {t('header.shop')}
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/products'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    {t('header.newArrivals')}
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/products'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    {t('header.collections')}
                                </Link>
                            </li>
                            <li role='none'>
                                <Link
                                    href='/about'
                                    className='hover:opacity-70 transition-opacity focus-visible-ring rounded'
                                    role='menuitem'>
                                    {t('header.about')}
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className='flex items-center gap-4'>
                        <IconButton
                            icon={Search}
                            ariaLabel={t('header.search')}
                        />
                        <Link
                            href='/cart'
                            className='p-2 hover:bg-gray-100 rounded-full transition-colors relative focus-visible-ring'
                            aria-label={`${t('header.cart')} con ${totalItems} artículos`}>
                            <ShoppingCart
                                className='w-5 h-5'
                                aria-hidden='true'
                            />
                            {isMounted && totalItems > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className='absolute top-0 right-0 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'
                                    aria-label={`${totalItems} artículos en el carrito`}>
                                    {totalItems}
                                </motion.span>
                            )}
                        </Link>
                        <IconButton
                            icon={Menu}
                            ariaLabel={t('header.menu')}
                            className='md:hidden'
                        />
                    </div>
                </nav>
            </Container>
        </header>
    )
}
