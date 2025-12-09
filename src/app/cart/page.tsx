import { Header } from '@/components/Header'
import { Cart } from '@/components/Cart'
import { Footer } from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Carrito de compras',
    description: 'Revisa los productos en tu carrito de compras',
}

export default function CartPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Cart />
            </main>
            <Footer />
        </div>
    )
}

