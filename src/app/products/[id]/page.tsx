import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductDetailById } from '@/lib/data/products'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ProductDetail } from '@/components/ProductDetail'
import type { Metadata } from 'next'

interface ProductPageProps {
    params: Promise<{ id: string }>
}

function buildProductJsonLd(product: ReturnType<typeof getProductDetailById>) {
    if (!product) return null

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        image: product.images,
        description: product.description,
        sku: String(product.id),
        category: product.category,
        brand: {
            '@type': 'Brand',
            name: 'StyleHub',
        },
        offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: product.price,
            availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            url: `https://stylehub.com/products/${product.id}`,
            itemCondition: 'https://schema.org/NewCondition',
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviews,
        },
    }
}

export async function generateMetadata({
    params,
}: ProductPageProps): Promise<Metadata> {
    const { id } = await params
    const product = getProductDetailById(id)

    if (!product) {
        return {
            title: 'Product Not Found',
        }
    }

    return {
        title: product.title,
        description: product.description,
        openGraph: {
            title: product.title,
            description: product.description,
            images: [
                {
                    url: product.image,
                    width: 1200,
                    height: 1200,
                    alt: product.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: product.title,
            description: product.description,
            images: [product.image],
        },
    }
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params
    const product = getProductDetailById(id)

    if (!product) {
        notFound()
    }

    const jsonLd = buildProductJsonLd(product)

    return (
        <div className='min-h-screen flex flex-col'>
            <Header />
            <main className='flex-1'>
                {jsonLd && (
                    <script
                        type='application/ld+json'
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(jsonLd),
                        }}
                    />
                )}
                <ProductDetail product={product} />
            </main>
            <Footer />
        </div>
    )
}
