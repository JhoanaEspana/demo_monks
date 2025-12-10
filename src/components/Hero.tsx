'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
    return (
        <section
            className='bg-gradient-to-br from-gray-50 to-gray-100'
            aria-labelledby='hero-heading'>
            <div className='container mx-auto px-4 py-20'>
                <div className='max-w-3xl mx-auto text-center'>
                    <motion.h1
                        id='hero-heading'
                        className='text-5xl mb-6'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}>
                        Descubre Tu Estilo
                    </motion.h1>
                    <motion.p
                        className='text-xl text-gray-600 mb-8'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}>
                        Explora nuestra colección curada de productos premium.
                        Desde moda hasta tecnología, encuentra todo lo que
                        necesitas para expresarte.
                    </motion.p>
                    <motion.div
                        className='flex gap-4 justify-center'
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}>
                        <Link
                            href='/products'
                            className='bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2 focus-visible-ring'>
                            Comprar Ahora
                            <ArrowRight
                                className='w-5 h-5'
                                aria-hidden='true'
                            />
                        </Link>
                        <Link
                            href='/products'
                            className='border border-black px-8 py-3 rounded-full hover:bg-gray-100 transition-colors focus-visible-ring'>
                            Ver Colecciones
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
