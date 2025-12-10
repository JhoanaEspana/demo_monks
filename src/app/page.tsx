import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductGrid } from '@/components/ProductGrid'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Demo jhoana España - Monks',
    description:
        'Descubre nuestra colección curada de productos premium. Desde moda hasta tecnología, encuentra todo lo que necesitas para expresarte.',
}

export default function HomePage() {
    return (
        <div className='min-h-screen flex flex-col'>
            <Header />
            <main className='flex-1'>
                <Hero />
                <ProductGrid />
            </main>
            <Footer />
        </div>
    )
}
