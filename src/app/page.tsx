import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductGrid } from '@/components/ProductGrid'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Home',
    description:
        'Discover our curated collection of premium products. From fashion to tech, find everything you need to express yourself.',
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
