import { Header } from '@/components/Header'
import { ProductGrid } from '@/components/ProductGrid'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Productos',
    description: 'Explora nuestra colección completa de productos premium.',
}

export default function ProductsPage() {
    return (
        <div className='min-h-screen flex flex-col'>
            <Header />
            <main className='flex-1'>
                <section className='pt-16 pb-2'>
                    <div className='container mx-auto px-4 text-center'>
                        <h1 className='text-5xl mb-2'>Todos los Productos</h1>
                        <p className='text-gray-600 mb-8'>
                            Descubre nuestra colección completa de productos
                            premium
                        </p>
                    </div>
                </section>
                <ProductGrid />
            </main>
            <Footer />
        </div>
    )
}
