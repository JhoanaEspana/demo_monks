import productsData from '@/data/products.json'
import productsDetailData from '@/data/products-detail.json'
import {
    ProductSchema,
    ProductDetailSchema,
    ProductsArraySchema,
    ProductsDetailObjectSchema,
    type Product,
    type ProductDetail,
} from '@/lib/schemas/product.schema'

// Validar y exportar productos
export const products: Product[] = ProductsArraySchema.parse(productsData)

// Validar y exportar productos detallados
export const productsDetail: Record<string, ProductDetail> =
    ProductsDetailObjectSchema.parse(productsDetailData)

// Función helper para obtener producto por ID
export function getProductById(id: number): Product | undefined {
    return products.find((p) => p.id === id)
}

// Función helper para obtener producto detallado por ID
export function getProductDetailById(
    id: number | string
): ProductDetail | undefined {
    const idString = String(id)
    return productsDetail[idString]
}

// Función helper para obtener producto detallado por slug
export function getProductDetailBySlug(
    slug: string
): ProductDetail | undefined {
    return Object.values(productsDetail).find((product) => product.slug === slug)
}

// Función helper para obtener slug por ID
export function getProductSlugById(id: number | string): string | undefined {
    const idString = String(id)
    const product = productsDetail[idString]
    return product?.slug
}

// Función para validar un producto
export function validateProduct(data: unknown): Product {
    return ProductSchema.parse(data)
}

// Función para validar un producto detallado
export function validateProductDetail(data: unknown): ProductDetail {
    return ProductDetailSchema.parse(data)
}
