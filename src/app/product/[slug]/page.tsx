import { notFound } from 'next/navigation'
import { getProductDetailBySlug } from '@/lib/data/products'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ProductDetail } from '@/components/ProductDetail'
import {
    buildProductJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/schemas/jsonld.schema'
import type { Metadata } from 'next'

interface ProductPageProps {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({
    params,
}: ProductPageProps): Promise<Metadata> {
    const { slug } = await params
    const product = getProductDetailBySlug(slug)

    if (!product) {
        return {
            title: 'Producto No Encontrado',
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
    const { slug } = await params
    const product = getProductDetailBySlug(slug)

    if (!product) {
        notFound()
    }

    // Generar schemas JSON-LD para SEO
    const productJsonLd = buildProductJsonLd(product)
    const breadcrumbJsonLd = buildBreadcrumbJsonLd(product)

    return (
        <div className='min-h-screen flex flex-col'>
            <Header />
            <main className='flex-1'>
                {/* Schema JSON-LD para el producto */}
                {productJsonLd && (
                    <script
                        type='application/ld+json'
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(productJsonLd),
                        }}
                    />
                )}
                {/* Schema JSON-LD para breadcrumbs */}
                {breadcrumbJsonLd && (
                    <script
                        type='application/ld+json'
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(breadcrumbJsonLd),
                        }}
                    />
                )}
                <ProductDetail product={product} />
            </main>
            <Footer />
        </div>
    )
}

