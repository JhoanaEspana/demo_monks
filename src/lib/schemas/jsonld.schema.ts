/**
 * Schema JSON-LD para SEO estructurado
 *
 * Este archivo contiene la función que genera el schema.org JSON-LD
 * para productos, que ayuda a los motores de búsqueda a entender
 * mejor el contenido de la página.
 */

import type { ProductDetail } from './product.schema'

/**
 * Construye el schema JSON-LD para un producto siguiendo el estándar schema.org
 *
 * @param product - El producto detallado del cual generar el schema
 * @returns Objeto JSON-LD válido o null si el producto no existe
 *
 * @example
 * ```tsx
 * const jsonLd = buildProductJsonLd(product);
 * // Se inserta en el HTML como:
 * // <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
 * ```
 */
export function buildProductJsonLd(
    product: ProductDetail | undefined
): object | null {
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
            price: String(product.price),
            availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            url: `https://stylehub.com/product/${product.slug}`,
            itemCondition: 'https://schema.org/NewCondition',
            priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
                .toISOString()
                .split('T')[0], // 1 año desde ahora
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviews,
            bestRating: 5,
            worstRating: 1,
        },
        // Propiedades adicionales opcionales
        ...(product.specifications.weight && {
            weight: product.specifications.weight,
        }),
        ...(product.specifications.dimensions && {
            size: product.specifications.dimensions,
        }),
    }
}

/**
 * Construye un schema JSON-LD para una lista de productos (BreadcrumbList)
 *
 * @param product - El producto actual
 * @returns Objeto JSON-LD para breadcrumbs
 */
export function buildBreadcrumbJsonLd(
    product: ProductDetail | undefined
): object | null {
    if (!product) return null

    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://stylehub.com',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Products',
                item: 'https://stylehub.com/products',
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: product.title,
                item: `https://stylehub.com/product/${product.slug}`,
            },
        ],
    }
}

/**
 * Construye un schema JSON-LD para la organización (Organization)
 *
 * @returns Objeto JSON-LD para la organización
 */
export function buildOrganizationJsonLd(): object {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'StyleHub',
        url: 'https://stylehub.com',
        logo: 'https://stylehub.com/logo.png',
        sameAs: [
            'https://www.facebook.com/stylehub',
            'https://www.instagram.com/stylehub',
            'https://www.twitter.com/stylehub',
        ],
    }
}
